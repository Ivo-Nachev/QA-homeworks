import { test, expect } from "@playwright/test";
import { connectToOracleDB } from "../connectionToOracleDB";
import oracledb from "oracledb";


test("Test Oracle DB Connection and Query Execution", async ({page}) => {
    const query = "select * from APP_CITY";  // може да използвате и друга таблица от базата данни
    const rows = await connectToOracleDB(query);
    console.log("Query Result:", rows);

    //Начин за проверка на резултата от заявката
    //expect(rows[0]).toContainText('Sofia');
    //expect(rows[1]).toContainText('Berlin');


});

test("TestTwo", async ({page}) => {
    const query = "select * from APP_COUNTRY";
    const rows = await connectToOracleDB(query);
    console.log("Query Result:", rows);

    //Начин за проверка на резултата от заявката
   expect(JSON.stringify(rows[0])).toContain('USA');
    //expect(rows[1]).toContainText('Berlin');
});

test("TestThree", async ({page}) => {
    const query = "select * from APP_User";
    const rows = await connectToOracleDB(query);
    console.log("Query Result:", rows);

    //Начин за проверка на резултата от заявката
   expect(JSON.stringify(rows[0])).toContain('Oliver');
    //expect(rows[1]).toContainText('Berlin');
});

test("TestFour", async ({page}) => {
    const query = "select * from APP_DRIVER";
    const rows = await connectToOracleDB(query);
    console.log("Query Result:", rows);

    //Начин за проверка на резултата от заявката
   expect(JSON.stringify(rows[0])).toContain('James');
    //expect(rows[1]).toContainText('Berlin');
});

test("TestFive", async ({page}) => {
    const query = "select * from APP_ORDER";
    const rows = await connectToOracleDB(query);
    console.log("Query Result:", rows);

    //Начин за проверка на резултата от заявката
   expect(JSON.stringify(rows[0])).toContain('123 Main St');
    //expect(rows[1]).toContainText('Berlin');
});