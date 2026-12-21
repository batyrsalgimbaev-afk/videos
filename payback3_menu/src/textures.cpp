#include "textures.h"

#include <algorithm>
#include <vector>

#define STB_IMAGE_IMPLEMENTATION
#define STBI_ONLY_PNG
#define STBI_ONLY_JPEG
#define STBI_NO_STDIO_WARNINGS
#include <stb_image.h>
#define STB_IMAGE_WRITE_IMPLEMENTATION
#include <stb_image_write.h>

#include "image_util.h"
#include "log.h"

namespace p3 {

namespace {

constexpr int kMaxTextureDim = 256;
constexpr int kMaxLoadsPerFrame = 4;  // spreads decoding over frames when a tab opens

// Drops errors left by the game so our own check is not polluted.
void DrainGlErrors() {
    for (int i = 0; i < 8 && glGetError() != GL_NO_ERROR; ++i) {}
}

GLuint Upload(const uint8_t* rgba, int w, int h) {
    GLint lastTexture = 0, lastUnpackBuffer = 0, lastAlignment = 4, lastRowLength = 0, lastActive = 0;
    glGetIntegerv(GL_ACTIVE_TEXTURE, &lastActive);
    glActiveTexture(GL_TEXTURE0);
    glGetIntegerv(GL_TEXTURE_BINDING_2D, &lastTexture);
    glGetIntegerv(GL_PIXEL_UNPACK_BUFFER_BINDING, &lastUnpackBuffer);
    glGetIntegerv(GL_UNPACK_ALIGNMENT, &lastAlignment);
    glGetIntegerv(GL_UNPACK_ROW_LENGTH, &lastRowLength);

    DrainGlErrors();
    GLuint tex = 0;
    glGenTextures(1, &tex);
    glBindTexture(GL_TEXTURE_2D, tex);
    glBindBuffer(GL_PIXEL_UNPACK_BUFFER, 0);
    glPixelStorei(GL_UNPACK_ALIGNMENT, 1);
    glPixelStorei(GL_UNPACK_ROW_LENGTH, 0);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA, w, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, rgba);
    const bool ok = glGetError() == GL_NO_ERROR;

    glPixelStorei(GL_UNPACK_ROW_LENGTH, lastRowLength);
    glPixelStorei(GL_UNPACK_ALIGNMENT, lastAlignment);
    glBindBuffer(GL_PIXEL_UNPACK_BUFFER, static_cast<GLuint>(lastUnpackBuffer));
    glBindTexture(GL_TEXTURE_2D, static_cast<GLuint>(lastTexture));
    glActiveTexture(static_cast<GLenum>(lastActive));
    if (!ok) {
        glDeleteTextures(1, &tex);
        return 0;
    }
    return tex;
}

}  // namespace

const TextureCache::Texture* TextureCache::Get(const std::string& path) {
    if (path.empty()) return nullptr;
    auto it = map_.find(path);
    if (it != map_.end()) return it->second.failed ? nullptr : &it->second;
    if (loadsThisFrame_ >= kMaxLoadsPerFrame) return nullptr;
    ++loadsThisFrame_;

    Texture t;
    int w = 0, h = 0, comp = 0;
    stbi_uc* pixels = stbi_load(path.c_str(), &w, &h, &comp, 4);
    if (!pixels || w <= 0 || h <= 0 || w > 8192 || h > 8192) {
        if (pixels) stbi_image_free(pixels);
        Log("texture: cannot load %s", path.c_str());
        t.failed = true;
        map_[path] = t;
        return nullptr;
    }
    std::vector<uint8_t> small;
    int sw = w, sh = h;
    DownscaleRgba(pixels, w, h, kMaxTextureDim, &small, &sw, &sh);
    stbi_image_free(pixels);
    t.id = Upload(small.data(), sw, sh);
    t.width = sw;
    t.height = sh;
    t.failed = t.id == 0;
    auto& slot = map_[path];
    slot = t;
    return t.failed ? nullptr : &slot;
}

void TextureCache::Invalidate(const std::string& path) {
    auto it = map_.find(path);
    if (it == map_.end()) return;
    if (it->second.id) glDeleteTextures(1, &it->second.id);
    map_.erase(it);
}

void TextureCache::Clear() {
    for (auto& [path, t] : map_) {
        if (t.id) glDeleteTextures(1, &t.id);
    }
    map_.clear();
}

bool CaptureCenterToPng(int surfaceW, int surfaceH, int size, const std::string& path, std::string* error) {
    size = std::min({size, surfaceW, surfaceH});
    if (size < 16) {
        *error = "слишком маленькая область";
        return false;
    }
    const int x = (surfaceW - size) / 2;
    const int y = (surfaceH - size) / 2;

    GLint lastPackBuffer = 0, lastPackAlignment = 4, lastReadBuffer = GL_BACK;
    glGetIntegerv(GL_PIXEL_PACK_BUFFER_BINDING, &lastPackBuffer);
    glGetIntegerv(GL_PACK_ALIGNMENT, &lastPackAlignment);
    glGetIntegerv(GL_READ_BUFFER, &lastReadBuffer);
    glBindBuffer(GL_PIXEL_PACK_BUFFER, 0);
    glPixelStorei(GL_PACK_ALIGNMENT, 1);
    glReadBuffer(GL_BACK);

    std::vector<uint8_t> pixels(static_cast<size_t>(size) * size * 4);
    DrainGlErrors();
    glReadPixels(x, y, size, size, GL_RGBA, GL_UNSIGNED_BYTE, pixels.data());
    const GLenum err = glGetError();

    glReadBuffer(static_cast<GLenum>(lastReadBuffer));
    glPixelStorei(GL_PACK_ALIGNMENT, lastPackAlignment);
    glBindBuffer(GL_PIXEL_PACK_BUFFER, static_cast<GLuint>(lastPackBuffer));
    if (err != GL_NO_ERROR) {
        *error = "glReadPixels: ошибка GL " + std::to_string(err);
        return false;
    }

    FlipRowsRgba(pixels.data(), size, size);
    for (size_t i = 3; i < pixels.size(); i += 4) pixels[i] = 255;  // frame alpha is meaningless here
    std::vector<uint8_t> small;
    int sw = size, sh = size;
    DownscaleRgba(pixels.data(), size, size, kMaxTextureDim, &small, &sw, &sh);
    if (!stbi_write_png(path.c_str(), sw, sh, 4, small.data(), sw * 4)) {
        *error = "не удалось записать " + path;
        return false;
    }
    return true;
}

}  // namespace p3
