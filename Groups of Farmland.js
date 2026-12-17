/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    let result = [];
    let m = land.length;
    let n = land[0].length;
    for(let i =0 ; i < m ; i++){ //rows
        for(let j =0  ; j< n ;j++){   //columns
            if (land[i][j] === 1){
                let r1 = i;
                let c1 = j;
                //
                let r2 = i;
                let c2 = j;
                //Finding the bottom rows
                while(r2 +1  < m && land[r2 + 1][j] === 1) {
                    r2++;
                }
                while (c2 + 1 < n && land[i][c2 + 1] === 1) {
                    c2++;
                }
                result.push([r1, c1, r2, c2]);
                for (let x = r1; x <= r2; x++) {
                    for (let y = c1; y <= c2; y++) {
                        land[x][y] = 0;
                    }
                }
            }
            

        }
    }
    return result;
    
};
