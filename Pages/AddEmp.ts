import { expect, Locator, Page } from "@playwright/test";
import path from "path";
 
export class AddEmp{
private page :Page
readonly ObjPim :Locator
readonly ObjAdd:Locator
readonly ObjFname: Locator
readonly ObjMname : Locator
readonly ObjLname: Locator
readonly ObjEmpID : Locator
readonly ObjPhotograph :Locator
readonly Objsave :Locator
readonly ObjEmpDisplaiID : Locator
constructor(page:Page)
{
this.page =page
this.ObjPim = page.getByRole('link',{name:'PIM'})
this.ObjAdd = page.getByRole('button',{name:'Add'})
this.ObjFname = page.locator('#firstName')
this.ObjMname = page.locator('#middleName')
this.ObjLname = page.locator('#lastName')
this.ObjEmpID = page.locator('#employeeId')
this.ObjPhotograph= page.locator('input.duplexBox')
this.Objsave = page.getByRole('button',{name:'Save'})
this.ObjEmpDisplaiID = page.locator('#personal_txtEmployeeId')

}
//method for Add emp
async HRM_Emp(fname:string,mname:string,lname:string)
{
  // let imagePath = path.join(__dirname,"./TestData/Filter.PNG")
await this.ObjPim.waitFor({state:'visible'})
await  this.ObjPim.click()
await this.ObjAdd.waitFor()
await this.ObjAdd.click()
await this.ObjFname.waitFor({state:'visible'})
await this.ObjFname.fill(fname)
await  this.ObjMname.fill(mname)
await  this.ObjLname.fill(lname)
//capture employee id
const Exp_ID =await this.ObjEmpID.inputValue()
await this.ObjPhotograph.waitFor()
await this.page.waitForTimeout(4000)
await  this.ObjPhotograph.setInputFiles("./TestData/Filter.PNG")
await this.page.waitForTimeout(2000)
await this.Objsave.click()
await this.ObjEmpDisplaiID.waitFor()
const Act_Id=await this.ObjEmpDisplaiID.inputValue()
expect(Act_Id).toBe(Exp_ID)
console.log(`Employee Added Success ${Act_Id}  ${Exp_ID}`)
return Act_Id


}

}