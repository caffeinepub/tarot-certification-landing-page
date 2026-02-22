import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Int "mo:core/Int";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  public type SectionVisibility = {
    about : Bool;
    curriculum : Bool;
    certification : Bool;
    whoIsItFor : Bool;
    transformation : Bool;
    faq : Bool;
  };

  public type EnrollmentSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    timestamp : Time.Time;
  };

  public type FaqItem = {
    id : Nat;
    question : Text;
    answer : Text;
    index : Nat;
  };

  module FaqItem {
    public func compare(faqItem1 : FaqItem, faqItem2 : FaqItem) : Order.Order {
      Nat.compare(faqItem1.index, faqItem2.index);
    };
  };

  public type LandingPageContent = {
    heroText : Text;
    aboutSanjana : Text;
    curriculumDetails : Text;
    certificationCopy : Text;
    whoIsItForList : [Text];
    transformationJourney : Text;
    pricing : Text;
    urgencyMessaging : Text;
    batchDateTime : Time.Time;
    countdownTarget : Time.Time;
    sectionVisibility : SectionVisibility;
    instructorPhoto : Text;
    heroBanner : Text;
    lastUpdated : Time.Time;
    faqs : [FaqItem];
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextFaqId = 0;

  var landingPageContent : LandingPageContent = {
    heroText = "";
    aboutSanjana = "";
    curriculumDetails = "";
    certificationCopy = "";
    whoIsItForList = [];
    transformationJourney = "";
    pricing = "";
    urgencyMessaging = "";
    batchDateTime = 0;
    countdownTarget = 0;
    sectionVisibility = {
      about = true;
      curriculum = true;
      certification = true;
      whoIsItFor = true;
      transformation = true;
      faq = true;
    };
    instructorPhoto = "";
    heroBanner = "";
    lastUpdated = 0;
    faqs = [];
  };

  let submissions = List.empty<EnrollmentSubmission>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitEnrollment(name : Text, email : Text, phone : Text) : async () {
    if (name.size() == 0) { Runtime.trap("Name cannot be empty") };
    if (email.size() == 0) { Runtime.trap("Email cannot be empty") };
    if (phone.size() == 0) { Runtime.trap("Phone cannot be empty") };

    submissions.add({
      name;
      email;
      phone;
      timestamp = Time.now();
    });
  };

  public query ({ caller }) func getSubmissions() : async [EnrollmentSubmission] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view submissions");
    };

    submissions.toArray();
  };

  public shared ({ caller }) func updateLandingPageContent(content : LandingPageContent) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update content");
    };
    landingPageContent := {
      content with
      lastUpdated = Time.now();
    };
  };

  public query ({ caller }) func getLandingPageContent() : async LandingPageContent {
    landingPageContent;
  };

  public shared ({ caller }) func addFaqItem(faq : FaqItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add FAQs");
    };

    let faqItem = {
      faq with
      id = nextFaqId;
    };

    nextFaqId += 1;

    landingPageContent := {
      landingPageContent with
      faqs = landingPageContent.faqs.concat([faqItem]);
      lastUpdated = Time.now();
    };
  };

  public shared ({ caller }) func updateFaqItem(updatedFaq : FaqItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update FAQs");
    };

    let faqs = landingPageContent.faqs.map(
      func(faq) {
        if (faq.id == updatedFaq.id) { updatedFaq } else { faq };
      }
    );
    landingPageContent := {
      landingPageContent with
      faqs;
      lastUpdated = Time.now();
    };
  };

  public shared ({ caller }) func deleteFaqItem(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete FAQs");
    };

    let faqs = landingPageContent.faqs.filter(
      func(faq) {
        faq.id != id;
      }
    );
    landingPageContent := {
      landingPageContent with
      faqs;
      lastUpdated = Time.now();
    };
  };

  public shared ({ caller }) func reorderFaqItems(ids : [Nat]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reorder FAQs");
    };

    let reversedIds = ids.reverse();

    var index = 0;
    let faqs = landingPageContent.faqs.map(
      func(faq) {
        switch (ids.reverse().findIndex(func(id) { id == faq.id })) {
          case (null) { { faq with index = index } };
          case (?newIndex) { { faq with index = newIndex } };
        };
      }
    );

    index += 1;
    landingPageContent := {
      landingPageContent with
      faqs = faqs.sort();
      lastUpdated = Time.now();
    };
  };
};
