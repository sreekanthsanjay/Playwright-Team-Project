import {test as base, expect} from "@playwright/test";
import PageManager from "../login_POM/PageManager";

export const test = base.extend({
    pomManager : async({page},use) =>{
        const pomManager = new PageManager(page);
        await use(pomManager);
    }
})
export {expect};