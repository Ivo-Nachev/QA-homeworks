import type { Locator, Page } from "@playwright/test";
import { Helper } from "../Help/helperBase";

export class LoginPage extends Helper {

    readonly userNameInput: Locator;
    readonly passwordInput: Locator;

    constructor(page: Page) {
        super(page);

        this.userNameInput = page.locator("css=#email");
        this.passwordInput = page.locator("css=#password");
        
    }
}