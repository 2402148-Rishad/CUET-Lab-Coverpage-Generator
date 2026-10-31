export interface CoverPageFormData {
  department: string;
  courseTitle: string;
  courseNo: string;
  experimentNo: string;
  experimentName: string;
  submittedTo: string;
  submittedToDesignation: string;
  submittedByName: string;
  studentId: string;
  section: string;
  level: string;
  term: string;
  dateOfExperiment: string;
  dateOfSubmission: string;
}

export const initialFormData: CoverPageFormData = {
  department: "",
  courseTitle: "",
  courseNo: "",
  experimentNo: "",
  experimentName: "",
  submittedTo: "",
  submittedToDesignation: "",
  submittedByName: "",
  studentId: "",
  section: "",
  level: "",
  term: "",
  dateOfExperiment: "",
  dateOfSubmission: "",
};
