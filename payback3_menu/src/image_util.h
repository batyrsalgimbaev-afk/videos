#pragma once

#include <cstdint>
#include <vector>

namespace p3 {

// Box-filter downscale of RGBA8 so that max(w, h) <= maxDim (integer factor).
// Copies unchanged when already small enough.
void DownscaleRgba(const uint8_t* src, int w, int h, int maxDim, std::vector<uint8_t>* out, int* outW, int* outH);

// Flips RGBA8 rows in place (glReadPixels returns bottom-up rows).
void FlipRowsRgba(uint8_t* pixels, int w, int h);

// Fits (w, h) into a box of `box` x `box` keeping aspect. Returns size.
void FitInBox(float w, float h, float box, float* outW, float* outH);

}  // namespace p3
