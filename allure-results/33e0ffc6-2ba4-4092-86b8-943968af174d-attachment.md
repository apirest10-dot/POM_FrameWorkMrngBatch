# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRMSingleData.spec.ts >> HRM Employee Managemen >> Add Employee
- Location: tests\HRMSingleData.spec.ts:15:9

# Error details

```
Error: ENOENT: no such file or directory, stat 'D:\POM-FrameWorkHRM\Pages\AI ScreenShot.PNG'
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import path from "path";
  3  | const imagePath = path.join(__dirname,"./AI ScreenShot.PNG")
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
  24 | this.ObjPhotograph= page.locator('#photofile')
  25 | this.Objsave = page.getByRole('button',{name:'Save'})
  26 | this.ObjEmpDisplaiID = page.locator('#personal_txtEmployeeId')
  27 | 
  28 | }
  29 | //method for Add emp
  30 | async HRM_Emp(fname:string,mname:string,lname:string)
  31 | {
  32 | await this.ObjPim.waitFor({state:'visible'})
  33 | await  this.ObjPim.click()
  34 | await this.ObjAdd.waitFor()
  35 | await this.ObjAdd.click()
  36 | await this.ObjFname.waitFor({state:'visible'})
  37 | await this.ObjFname.fill(fname)
  38 | await  this.ObjMname.fill(mname)
  39 | await  this.ObjLname.fill(lname)
  40 | //capture employee id
  41 | const Exp_ID =await this.ObjEmpID.inputValue()
  42 | await this.ObjPhotograph.waitFor()
> 43 | await  this.ObjPhotograph.setInputFiles(imagePath)
     |  ^ Error: ENOENT: no such file or directory, stat 'D:\POM-FrameWorkHRM\Pages\AI ScreenShot.PNG'
  44 | await this.Objsave.click()
  45 | await this.ObjEmpDisplaiID.waitFor()
  46 | const Act_Id=await this.ObjEmpDisplaiID.inputValue()
  47 | expect(Act_Id).toBe(Exp_ID)
  48 | console.log(`Employee Added Success ${Act_Id}  ${Exp_ID}`)
  49 | return Act_Id
  50 | 
  51 | 
  52 | }
  53 | 
  54 | }
```