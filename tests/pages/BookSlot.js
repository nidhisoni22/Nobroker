export class BookSlot {
    constructor(page) {
        this.page = page;
        this.homecleaning= page.locator('div').filter({ hasText: /^Home Cleaning$/ }).first()
        this.kitchenCleaning=page.locator('.bg-white > div > div:nth-child(2) > .rounded-full')
        this.microwaveCleaning=page.locator('div').filter({ hasText: /^Microwave Cleaning$/ }).nth(4)
         this.utilityCleaning=page.locator('#ADONS_MICROWAVE_CLEANING > .flex.items-start.justify-between > .relative > .flex > .text-14')
        //this.utilityCleaning=page.getByRole('button',{name:'Add'})
        // this.changeAddress=page.getByText('Change')
        // this.addNew=page.locator('Add New Address')
        // this.location=page.getByRole('combobox',{name:'Search your society or'}) //fill ,click
        // this.dropdown=page.getByText('Pimpri-Chinchwad,Maharashtra').nth(0)
        // this.confirmlocation=page.locator('div').filter({hasText: /^Confirm location$/})
        // this.flat=page.getByRole('textbox',{name:'Enter your flat/house no.'}) //fill
        // this.Street=page.getByRole('textbox',{name:'Enter Street Address'})  //fill
        // this.saveAsbtn=page.getByText('button', { name: 'Other' })
        // this.savesfill=page.getByRole('radio', { name: 'Travelling House' }) //check
        // this.date=page.getByText('28Sun') //click
        // this.time=page.getByText('10:30 AM') //click
         this.proceed=page.getByRole('button',{name:'Proceed'})

    }   

    async bookingCleanSlot() {
        // const{locality,flat,Street}=bookData;
   
await this.homecleaning.click();
    await this.kitchenCleaning.click();
    await this.microwaveCleaning.click();
    await this.utilityCleaning.click();
    await this.proceed.click();

//     // Address flow
//     await this.changeAddress.click();
//     await this.addNew.click();

//     await this.location.click();
//     await this.location.fill(locality);

       
//  await this.dropdown.click();
//     await this.confirmLocation.click();

//     await this.flat.fill(flat);
//     await this.Street.fill(Street);

//     await this.saveAsbtn.click();
//     await this.savesfill.check();
//     await this.proceed.click();
// //date 
       
//     await this.date.click();
//     await this.time.click();

//     await this.proceed.click();
    }
}