# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingExcel.spec.ts >> MultipleData Using ExcelFile >> Add Employee With multiple data Using Excel David,R
- Location: tests\MultipleDataUsingExcel.spec.ts:26:7

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByRole('link', { name: 'Logout', exact: true })
    - locator resolved to <a href="/symfony/web/index.php/auth/logout">Logout</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class AdminLogoutPage{
  4  |     page :Page
  5  |     readonly Objwelcome :Locator
  6  |     readonly ObjLogout : Locator
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page =page
  10 |         this.Objwelcome =page.getByRole('link',{name:'Welcome Md',exact:true})
  11 |         this.ObjLogout = page.getByRole('link',{name:'Logout',exact:true})
  12 |     }
  13 |     //write method
  14 |     async HRmLogout()
  15 |     {
  16 |         await this.Objwelcome.waitFor()
  17 |        await this.Objwelcome.click()
  18 |        await this.ObjLogout.waitFor()
> 19 |        await this.ObjLogout.click() 
     |                             ^ Error: locator.click: Test ended.
  20 |     }
  21 | }    
```