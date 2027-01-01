namespace calliopeFont {
    //% shim=__calliopeFont::getCharBitsCpp
    export function getCharBitsCpp(charCode: number): number {
        return 0;
    }

    //% block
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
