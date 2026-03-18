import{TestData} from '../TestData/LoginData.json';

class LoginPage{

       page:any;
       userName: any;
       password: any;
       submit:any;

    constructor(page: any){

        this.page =page;
        this.userName=   this.page.locator("[name='username']").fill('Admin');
        this.password= this.page.locator("[name='password']").fill('admin123');
        this.submit= this.page.locator('[type="submit"]').click();


    }

    async loginPage(userNametxt: any, passwordtxt:any){

        await this.page.locator("[name='username']").fill(this.userName);
       await this.page.locator("[name='password']").fill(this.password);

      await this.page.locator('[type="submit"]').click();
    }
} 
