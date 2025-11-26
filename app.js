let pronoun = ["the", "our"];
let adj = ["great", "big"];
let noun = ["jogger", "racoon"];
let domain = [".com", ".net", ".us", ".io", ".arg"];

for (let pro of pronoun) {
    for (let ad of adj) {
        for (let nou of noun) {
            for (let dom of domain) {
                console.log(pro + ad + nou + dom);
            }
        }
    }
}