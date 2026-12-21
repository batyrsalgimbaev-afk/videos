#pragma once

#include <GLES3/gl3.h>

#include <string>
#include <unordered_map>

namespace p3 {

// PNG/JPG files -> GL textures, created lazily on the render thread.
class TextureCache {
public:
    struct Texture {
        GLuint id = 0;
        int width = 0;
        int height = 0;
        bool failed = false;
    };

    void BeginFrame() { loadsThisFrame_ = 0; }
    // Returns nullptr while not loaded yet or on failure.
    const Texture* Get(const std::string& path);
    // Deletes the GL texture for one file (context must be current).
    void Invalidate(const std::string& path);
    // Context destroyed: forget names without deleting them.
    void Forget() { map_.clear(); }
    // Context alive: delete everything.
    void Clear();

private:
    std::unordered_map<std::string, Texture> map_;
    int loadsThisFrame_ = 0;
};

// Reads a centered size x size square of the default framebuffer and writes a PNG
// (downscaled to 256 px max). Call with framebuffer 0 bound, before the menu draws.
bool CaptureCenterToPng(int surfaceW, int surfaceH, int size, const std::string& path, std::string* error);

}  // namespace p3
