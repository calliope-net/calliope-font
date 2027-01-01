namespace calliopeFont {
    //% shim=__calliopeFont::getCharBitsCpp
    export function getCharBitsCpp(charCode: number): number {
        return 0;
    }

    //% block="Bitmuster von Zeichen %char (cpp)"
    export function getCharBitmap(char: string): number[] {
        let res = [0, 0, 0, 0, 0];
        if (!char || char.length === 0) return res;

        let packed = getCharBitsCpp(char.charCodeAt(0));
        for (let y = 0; y < 5; y++) {
            res[y] = (packed >> (y * 5)) & 0x1F;
        }
        return res;
    }
}


namespace calliopeFont {

    interface ReadonlyBuffer {
        readonly length: number;
        readonly [index: number]: number;
        getUint8(offset: number): number;
        slice(offset?: number, length?: number): Buffer;
    }

    const READONLY_FONT: ReadonlyBuffer = hex`...`;

    function readonly_item(offest: number) {
        // return READONLY_FONT.getUint8(offest)
        return READONLY_FONT[offest]
    }



    // Offizieller micro:bit / Calliope 5x5 Font (ASCII 32..126, je 5 Bytes pro Zeichen)
    const FONT_DATA = hex`
        000000000004040400040a0a0000000a1f0a1f0a040f140a1e191a040b1308140815020404000000
        020404040208040404080a041f040a00040e0400000000040800000e000000000000040102040810
        0e1111110e040c04040e0e1106081f1f0204110e02060a1f021f101e011e0e101e110e1f01020404
        0e110e110e0e110f010e000400040000040004080204080402001f001f0008040204080e11060004
        0e1117140f0e111f11111e111e111e0e1110110e1c1211121c1f101c101f1f101c10100e1013110e
        11111f11110e0404040e070202120c11121c1211101010101f111b15111111191513110e1111110e
        1e111e10100e1115120d1e111e12110f100e011e1f04040404111111110e1111110a04111115150a
        110a040a1111110a04041f0204081f0e0808080e10080402010e0202020e040a110000000000001f
        0804000000000e010f0f10101e11111e000e10100e01010f110f000e111e0e06081c0808000f110f
        0e10101e11110400040404020002020c1010121c120c0404040e001b151511001e111111000e1111
        0e001e111e10000f110f01000e101010000f18061e04040e0406001111110f0011110a0400111515
        0a00110a040a110011110f010e001f0204081f060408040604040404040c0402040c0815020000
    `;

    /**
     * Liest das 5x5-Bitmuster eines Zeichens als Array mit 5 Zahlen (Zeile 0..4) aus.
     */
    //% block="Bitmuster von Zeichen %char (hex)"
    export function getCharBitmapfromHEX(char: string): number[] {
        let res = [0, 0, 0, 0, 0];
        if (!char || char.length === 0) return res;

        let code = char.charCodeAt(0);
        if (code < 32 || code > 126) return res;

        let offset = (code - 32) * 5;
        for (let y = 0; y < 5; y++) {
            res[y] = FONT_DATA[offset + y];
        }
        return res;
    }

}
