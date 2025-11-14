import type{ Locator, Page } from "@playwright/test";
import { Helper } from "../Help/helperBase";

export class hammerSearch extends Helper {

    readonly searchBar: Locator;
    readonly searchButton: Locator;


    constructor(page: Page) {

        super(page);

        this.searchBar = page.locator("css=#search-query");
        this.searchButton = page.locator("id=filters");
    }
}