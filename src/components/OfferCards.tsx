import { FileText, User, Phone, MapPin, Mail, Calendar } from "lucide-react";

const OfferCards = () => {
  const leadDetails = [
    {
      icon: User,
      title: "Full Name",
      description: "Complete contact details"
    },
    {
      icon: Phone,
      title: "Phone Number",
      description: "Direct contact number"
    },
    {
      icon: Mail,
      title: "Email Address",
      description: "For automated follow-up"
    },
    {
      icon: MapPin,
      title: "Property Location",
      description: "Address and area details"
    },
    {
      icon: FileText,
      title: "Enquiry Details",
      description: "Type, value, and requirements"
    },
    {
      icon: Calendar,
      title: "Enquiry Date",
      description: "Fresh, timestamped leads"
    }
  ];

  return (
    <section id="lead-details" className="py-20 relative overflow-hidden section-separator bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Details You Get With Each Lead
          </h2>
          <p className="text-xl text-muted-foreground">
            Every enquiry comes with complete information to help you provide the best service
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {leadDetails.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <div 
                key={index} 
                className="bg-card rounded-xl p-6 shadow-md border border-border transition-all duration-300 hover:shadow-lg hover:border-primary/30"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{detail.title}</h3>
                <p className="text-sm text-muted-foreground">{detail.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground italic max-w-2xl mx-auto">
            All enquiries are delivered via the platform with automated follow-up running in the background
          </p>
        </div>
      </div>
    </section>
  );
};

export default OfferCards;