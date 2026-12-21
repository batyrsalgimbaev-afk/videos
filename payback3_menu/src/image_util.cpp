#include "image_util.h"

#include <cstring>

namespace p3 {

void DownscaleRgba(const uint8_t* src, int w, int h, int maxDim, std::vector<uint8_t>* out, int* outW, int* outH) {
    int factor = 1;
    while ((w + factor - 1) / factor > maxDim || (h + factor - 1) / factor > maxDim) ++factor;
    const int ow = (w + factor - 1) / factor;
    const int oh = (h + factor - 1) / factor;
    out->assign(static_cast<size_t>(ow) * oh * 4, 0);
    for (int oy = 0; oy < oh; ++oy) {
        for (int ox = 0; ox < ow; ++ox) {
            uint32_t sum[4] = {0, 0, 0, 0};
            uint32_t n = 0;
            for (int dy = 0; dy < factor; ++dy) {
                const int sy = oy * factor + dy;
                if (sy >= h) break;
                for (int dx = 0; dx < factor; ++dx) {
                    const int sx = ox * factor + dx;
                    if (sx >= w) break;
                    const uint8_t* p = src + (static_cast<size_t>(sy) * w + sx) * 4;
                    for (int c = 0; c < 4; ++c) sum[c] += p[c];
                    ++n;
                }
            }
            uint8_t* d = out->data() + (static_cast<size_t>(oy) * ow + ox) * 4;
            for (int c = 0; c < 4; ++c) d[c] = static_cast<uint8_t>((sum[c] + n / 2) / n);
        }
    }
    *outW = ow;
    *outH = oh;
}

void FlipRowsRgba(uint8_t* pixels, int w, int h) {
    const size_t stride = static_cast<size_t>(w) * 4;
    std::vector<uint8_t> tmp(stride);
    for (int y = 0; y < h / 2; ++y) {
        uint8_t* a = pixels + static_cast<size_t>(y) * stride;
        uint8_t* b = pixels + static_cast<size_t>(h - 1 - y) * stride;
        std::memcpy(tmp.data(), a, stride);
        std::memcpy(a, b, stride);
        std::memcpy(b, tmp.data(), stride);
    }
}

void FitInBox(float w, float h, float box, float* outW, float* outH) {
    if (w <= 0 || h <= 0) {
        *outW = *outH = 0;
        return;
    }
    const float s = (w > h) ? box / w : box / h;
    *outW = w * s;
    *outH = h * s;
}

}  // namespace p3
