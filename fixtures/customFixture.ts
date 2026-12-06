import {test as baseTest} from '@playwright/test';

type testFixtureExample = {
    fixture1: string;
    fixture2: number;
}

type workerFixtureExample = {
    workerFixture1: String;
}

export const test =  baseTest.extend<testFixtureExample, workerFixtureExample>({

    fixture1: async({}, use) => {
        
        const fixture1 = "Fixture 1 is executed";
        console.log("Before Executing fixture 1");
        await use(fixture1);
        console.log("After excuting fixture 1");
    },
    fixture2: async({}, use) => {        
        const fixture2 = 23_07_2002
        await use(fixture2);
        console.log("After executing fixture 2")
    },

    workerFixture1: [async({}, use) => {
        console.log("Before Executing Worker fixture 1")
        const workerFixture1 = "Worker Fixture 1 is executed"
        await use(workerFixture1)
        console.log("After executing worker fixture 1"); //will execute at last
    }, {scope: "worker"}]
})