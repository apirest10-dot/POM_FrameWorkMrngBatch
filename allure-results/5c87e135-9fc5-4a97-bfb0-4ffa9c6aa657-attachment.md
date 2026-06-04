# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingJson.spec.ts >> MultipleData Using Json >> Add Emp with multiple data Akhilesh23
- Location: tests\MultipleDataUsingJson.spec.ts:17:7

# Error details

```
Error: expect.toHaveURL: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import { url } from "inspector";
  3  | 
  4  | export class AdminLoginPage{
  5  | //declare varibales for login
  6  | readonly page :Page
  7  | readonly ObjUser : Locator
  8  | readonly ObjPass :Locator
  9  | readonly ObjLogin : Locator
  10 | //to initilise values for above varibale creat constructor
  11 | constructor(page:Page)
  12 | {
  13 |     this.page =page
  14 |     this.ObjUser = page.locator('#txtUsername')
  15 |     this.ObjPass = page.locator('#txtPassword')
  16 |     this.ObjLogin = page.getByRole('button',{name:'LOGIN',exact:true})
  17 | }
  18 | //method for launch url
  19 | async launchUrl(Url:string){
  20 |     await this.page.goto(Url)
  21 | }
  22 | //method for login
  23 | async HRMLogin(user:string,pass:string)
  24 | {
  25 |     await this.page.waitForLoadState('load')
  26 |     await this.ObjUser.waitFor({state:'visible'})
  27 |     await this.ObjUser.fill(user)
  28 |     await this.ObjPass.waitFor({state:'visible'})
  29 |     await this.ObjPass.fill(pass)
  30 |     await this.ObjLogin.click()
> 31 |     await expect(this.page).toHaveURL(/dashboard/)
     |                             ^ Error: expect.toHaveURL: Target page, context or browser has been closed
  32 | 
  33 | }
  34 | 
  35 | }
```