import { create } from "zustand";

export const useCourseStore = create((set) => ({
    filters: {
        category: "ALL",
        keyword: "",
    },
    setCategory: (category) =>
        set((state) => ({
            filters: { ...state.filters, category },
        })),
    setKeyword: (keyword) =>
        set((state) => ({
            filters: { ...state.filters, keyword },
        })),
    resetFilters: () => set({ filters: { category: "ALL", keyword: "" } }),

    enrolledCourseIds: [],
    setEnrolledCourses: (ids) => set({ enrolledCourseIds: ids }),
    enrollCourse: (courseId) =>
        set((state) => ({
            enrolledCourseIds: state.enrolledCourseIds.includes(courseId)
                ? state.enrolledCourseIds
                : [...state.enrolledCourseIds, courseId],
        })),
    cancelCourse: (courseId) =>
        set((state) => ({
            enrolledCourseIds: state.enrolledCourseIds.filter(
                (id) => id !== courseId,
            ),
        })),
}));
