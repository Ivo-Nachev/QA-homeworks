import type { Locator, Page } from "@playwright/test";
import { Helper } from "../Help/helperBase";

export class passwordChange extends Helper{

    readonly emailInput: Locator;
    


    constructor(page: Page){
        super(page);

        this.emailInput = page.locator("css=#email");
        
    }
}