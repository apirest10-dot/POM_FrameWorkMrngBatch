# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingExcel.spec.ts >> MultipleData Using ExcelFile >> Add Employee With multiple data Using Excel Akhi4,p
- Location: tests\MultipleDataUsingExcel.spec.ts:26:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#firstName') to be visible
    - waiting for" http://orangehrm.qedgetech.com/symfony/web/index.php/auth/logout" navigation to finish...
    - navigated to "http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - textbox [ref=e5]
  - generic [ref=e6]:
    - img [ref=e8]
    - img [ref=e11]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import path from "path";
  3  |  
  4  | export class AddEmp{
  5  | private page :Page
  6  | readonly ObjPim :Locator
  7  | readonly ObjAdd:Locator
  8  | readonly ObjFname: Locator
  9  | readonly ObjMname : Locator
  10 | readonly ObjLname: Locator
  11 | readonly ObjEmpID : Locator
  12 | readonly ObjPhotograph :Locator
  13 | readonly Objsave :Locator
  14 | readonly ObjEmpDisplaiID : Locator
  15 | constructor(page:Page)
  16 | {
  17 | this.page =page
  18 | this.ObjPim = page.getByRole('link',{name:'PIM'})
  19 | this.ObjAdd = page.getByRole('button',{name:'Add'})
  20 | this.ObjFname = page.locator('#firstName')
  21 | this.ObjMname = page.locator('#middleName')
  22 | this.ObjLname = page.locator('#lastName')
  23 | this.ObjEmpID = page.locator('#employeeId')
  24 | this.ObjPhotograph= page.locator('input.duplexBox')
  25 | this.Objsave = page.getByRole('button',{name:'Save'})
  26 | this.ObjEmpDisplaiID = page.locator('#personal_txtEmployeeId')
  27 | 
  28 | }
  29 | //method for Add emp
  30 | async HRM_Emp(fname:string,mname:string,lname:string)
  31 | {
  32 |   // let imagePath = path.join(__dirname,"./TestData/Filter.PNG")
  33 | await this.ObjPim.waitFor({state:'visible'})
  34 | await  this.ObjPim.click()
  35 | await this.ObjAdd.waitFor()
  36 | await this.ObjAdd.click()
> 37 | await this.ObjFname.waitFor({state:'visible'})
     |                     ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  38 | await this.ObjFname.fill(fname)
  39 | await  this.ObjMname.fill(mname)
  40 | await  this.ObjLname.fill(lname)
  41 | //capture employee id
  42 | const Exp_ID =await this.ObjEmpID.inputValue()
  43 | await this.ObjPhotograph.waitFor()
  44 | await this.page.waitForTimeout(4000)
  45 | await  this.ObjPhotograph.setInputFiles("./TestData/Filter.PNG")
  46 | await this.page.waitForTimeout(2000)
  47 | await this.Objsave.click()
  48 | await this.ObjEmpDisplaiID.waitFor()
  49 | const Act_Id=await this.ObjEmpDisplaiID.inputValue()
  50 | expect(Act_Id).toBe(Exp_ID)
  51 | console.log(`Employee Added Success ${Act_Id}  ${Exp_ID}`)
  52 | return Act_Id
  53 | 
  54 | 
  55 | }
  56 | 
  57 | }
```