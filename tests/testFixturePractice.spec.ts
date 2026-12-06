import {test} from '../fixtures/customFixture';

test("1. Fixture 1", async({fixture1, workerFixture1}) => {
    console.log(fixture1);
    console.log(workerFixture1);
    
})

test("2. Fixture 2", async({fixture2}) => {
    console.log(fixture2);

})

// test("3. Worker Fixture 1", async({workerFixture1}) => {
//     console.log(workerFixture1);
// })