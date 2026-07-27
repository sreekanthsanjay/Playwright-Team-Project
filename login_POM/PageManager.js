import LoginPage from "../login_POM/login.page";
import ProductsPage from "../login_POM/products.page";
import HomeImprovements from "../login_POM/homeImprovement.page";
import ProductsValidation from "../login_POM/productsValidation.page";
class PageManager{
    constructor(page){
        this.login = new LoginPage(page);
        this.productsPage = new ProductsPage(page);
        this.homeImprovements = new HomeImprovements(page);
        this.productValid = new ProductsValidation(page);
    }
}
export default PageManager