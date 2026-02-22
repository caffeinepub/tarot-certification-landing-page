import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LandingPageContent {
    curriculumDetails: string;
    whoIsItForList: Array<string>;
    faqs: Array<FaqItem>;
    countdownTarget: Time;
    lastUpdated: Time;
    heroText: string;
    heroBanner: string;
    transformationJourney: string;
    pricing: string;
    sectionVisibility: SectionVisibility;
    instructorPhoto: string;
    certificationCopy: string;
    batchDateTime: Time;
    aboutSanjana: string;
    urgencyMessaging: string;
}
export type Time = bigint;
export interface EnrollmentSubmission {
    name: string;
    email: string;
    timestamp: Time;
    phone: string;
}
export interface SectionVisibility {
    faq: boolean;
    transformation: boolean;
    curriculum: boolean;
    whoIsItFor: boolean;
    about: boolean;
    certification: boolean;
}
export interface FaqItem {
    id: bigint;
    question: string;
    answer: string;
    index: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFaqItem(faq: FaqItem): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteFaqItem(id: bigint): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLandingPageContent(): Promise<LandingPageContent>;
    getSubmissions(): Promise<Array<EnrollmentSubmission>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    reorderFaqItems(ids: Array<bigint>): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitEnrollment(name: string, email: string, phone: string): Promise<void>;
    updateFaqItem(updatedFaq: FaqItem): Promise<void>;
    updateLandingPageContent(content: LandingPageContent): Promise<void>;
}
