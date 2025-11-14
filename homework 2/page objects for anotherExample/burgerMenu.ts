import type { Locator, Page } from "@playwright/test";
import { Helper } from "../Help/helperBase";

export class burgerMenu extends Helper {

    readonly iconButton: Locator;
    readonly aboutHref: Locator;
    readonly allItems: Locator;
    readonly reset: Locator;
    readonly logOut: Locator;

    constructor(page: Page) {
        super(page);

        this.iconButton = page.locator("id=react-burger-menu-btn");
        this.aboutHref = page.locator("id=about_sidebar_link");
        this.allItems = page.locator("id=inventory_sidebar_link");
        this.reset = page.locator("id=reset_sidebar_link");
        this.logOut = page.locator("id=logout_sidebar_link");
    }
}