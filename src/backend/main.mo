import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  // Type definition
  type ContactForm = {
    name : Text;
    phone : Text;
    message : Text;
  };

  // ContactForm module for comparison
  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.name, form2.name);
    };
  };

  // Internal state
  let forms = Map.empty<Nat, ContactForm>();
  var nextId = 0;

  // Create new contact form
  public shared ({ caller }) func saveContactForm(name : Text, phone : Text, message : Text) : async Nat {
    let contactForm : ContactForm = {
      name;
      phone;
      message;
    };

    forms.add(nextId, contactForm);
    let createdId = nextId;
    nextId += 1;
    createdId;
  };

  // Get all contact forms (sorted by name)
  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    forms.values().toArray().sort();
  };

  // Get contact form by id helper
  func getContactFormByIdInternal(id : Nat) : ContactForm {
    switch (forms.get(id)) {
      case (null) { Runtime.trap("Contact form with id " # id.toText() # " does not exist. ") };
      case (?form) { form };
    };
  };

  // Get single contact form
  public query ({ caller }) func getContactForm(id : Nat) : async ContactForm {
    getContactFormByIdInternal(id);
  };

  // Delete contact form
  public shared ({ caller }) func deleteContactForm(id : Nat) : async () {
    ignore getContactFormByIdInternal(id);
    forms.remove(id);
  };

  // Update contact form
  public shared ({ caller }) func updateContactForm(id : Nat, contactForm : ContactForm) : async () {
    ignore getContactFormByIdInternal(id);
    forms.add(id, contactForm);
  };
};
