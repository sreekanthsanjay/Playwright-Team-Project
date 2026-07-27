import {test as base, expect} from "@playwright/test"
import productsValidation from "../login_POM/productsValidation.page.js"

export const test = base.extend({
    validationFixture : async({page}, use) =>{
        const prodValid = new productsValidation(page);
        await use(prodValid);
    }
})
export {expect};