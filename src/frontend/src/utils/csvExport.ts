import type { EnrollmentSubmission } from '../backend';

export function exportToCSV(submissions: EnrollmentSubmission[]) {
    const headers = ['Name', 'Email', 'Phone', 'Timestamp'];
    const rows = submissions.map((sub) => [
        sub.name,
        sub.email,
        sub.phone,
        new Date(Number(sub.timestamp) / 1_000_000).toLocaleString()
    ]);

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    const date = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `enrollments-${date}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
