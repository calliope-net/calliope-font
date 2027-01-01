#include "pxt.h"

namespace __calliopeFont {
    //%
    int getCharBitsCpp(int charCode) {
        if (charCode < 32 || charCode > 126) return 0;
        
        const unsigned char* fontData = MicroBitFont::defaultFont;
        int offset = (charCode - 32) * 5;
        
        int packed = 0;
        for (int y = 0; y < 5; y++) {
            packed |= ((fontData[offset + y] & 0x1F) << (y * 5));
        }
        return packed;
    }
}
