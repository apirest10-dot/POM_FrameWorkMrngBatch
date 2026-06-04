# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingJson.spec.ts >> MultipleData Using Json >> Add Emp with multiple data Akhilesh23
- Location: tests\MultipleDataUsingJson.spec.ts:17:7

# Error details

```
Error: ENOENT: no such file or directory, stat 'D:\POM-FrameWorkHRM\Pages\TestData\Filter.PNG'
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - textbox [ref=e5]
  - generic [ref=e6]:
    - img [ref=e8]
    - generic [ref=e9]:
      - img [ref=e11]
      - generic [ref=e39]:
        - generic [ref=e40]: LOGIN Panel
        - generic [ref=e41]:
          - textbox [ref=e42]
          - text: Username
        - generic [ref=e43]:
          - textbox [ref=e44]
          - text: Password
        - generic [ref=e46]:
          - button "LOGIN" [ref=e47] [cursor=pointer]
          - link "Forgot your password?" [ref=e49] [cursor=pointer]:
            - /url: /symfony/web/index.php/auth/requestPasswordResetCode
  - generic [ref=e52]:
    - text: "Alternative Login :"
    - combobox [ref=e53]:
      - option "-- Select --" [selected]
    - button "Login" [disabled] [ref=e54]
  - generic [ref=e55]:
    - generic [ref=e56]:
      - text: OrangeHRM 4.10.1
      - text: © 2005 - 2026
      - link "OrangeHRM, Inc" [ref=e57] [cursor=pointer]:
        - /url: http://www.orangehrm.com
      - text: . All rights reserved.
    - generic [ref=e58]:
      - link "LinkedIn OrangeHRM group" [ref=e59] [cursor=pointer]:
        - /url: http://www.linkedin.com/groups?home=&gid=891077
        - img "LinkedIn OrangeHRM group" [ref=e60]
      - link "OrangeHRM on Facebook" [ref=e61] [cursor=pointer]:
        - /url: http://www.facebook.com/OrangeHRM
        - img "OrangeHRM on Facebook" [ref=e62]
      - link "OrangeHRM on twitter" [ref=e63] [cursor=pointer]:
        - /url: http://twitter.com/orangehrm
        - img "OrangeHRM on twitter" [ref=e64]
      - link "OrangeHRM on youtube" [ref=e65] [cursor=pointer]:
        - /url: http://www.youtube.com/orangehrm
        - img "OrangeHRM on youtube" [ref=e66]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import path from "path";
  3  | const imagePath = path.join(__dirname,"./TestData/Filter.PNG")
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
  43 | await this.page.waitForTimeout(4000)
> 44 | await  this.ObjPhotograph.setInputFiles(imagePath)
     |  ^ Error: ENOENT: no such file or directory, stat 'D:\POM-FrameWorkHRM\Pages\TestData\Filter.PNG'
  45 | await this.page.waitForTimeout(2000)
  46 | await this.Objsave.click()
  47 | await this.ObjEmpDisplaiID.waitFor()
  48 | const Act_Id=await this.ObjEmpDisplaiID.inputValue()
  49 | expect(Act_Id).toBe(Exp_ID)
  50 | console.log(`Employee Added Success ${Act_Id}  ${Exp_ID}`)
  51 | return Act_Id
  52 | 
  53 | 
  54 | }
  55 | 
  56 | }
```