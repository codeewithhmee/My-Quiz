const cosine = function (arr1, arr2) {
    if (arr1.length !== arr2.length || arr1.length === 0) {
        throw new Error("Invalid vector dimensions");
    }

    let ans = 0;
    let mag1 = 0;
    let mag2 = 0;

    for (let i = 0; i < arr1.length; i++) {
        ans += arr1[i] * arr2[i];
        mag1 += arr1[i] * arr1[i];
        mag2 += arr2[i] * arr2[i];
    }

    if (mag1 === 0 || mag2 === 0) return 0;

    return ans / (Math.sqrt(mag1) * Math.sqrt(mag2));
};

module.exports = cosine;