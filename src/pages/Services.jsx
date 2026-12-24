import ServicesHero from "../components/ServicesHero";
import ServicesOverview from "../components/ServicesOverview";
import ServicesCategories from "../components/ServicesCategories";
import ServicesProcess from "../components/ServicesProcess";
import ServicesWhyChooseUs from "../components/ServicesWhyChooseUs";
import ServicesCTA from "../components/ServicesCTA";

const Services = () => {
  return (
    <main>
      <ServicesHero />
      <ServicesOverview />
      <ServicesCategories />
      <ServicesProcess />
      <ServicesWhyChooseUs />
      <ServicesCTA />
    </main>
  );
};

export default Services;