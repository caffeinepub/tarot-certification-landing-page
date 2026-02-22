import { useState, useMemo } from 'react';
import { useEnrollmentSubmissions } from '../../hooks/useEnrollmentSubmissions';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Loader2, Download, Search } from 'lucide-react';
import { exportToCSV } from '../../utils/csvExport';

export default function EnrollmentsTable() {
    const { data: submissions, isLoading } = useEnrollmentSubmissions();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSubmissions = useMemo(() => {
        if (!submissions) return [];
        if (!searchTerm) return submissions;

        const term = searchTerm.toLowerCase();
        return submissions.filter(
            (sub) =>
                sub.name.toLowerCase().includes(term) ||
                sub.email.toLowerCase().includes(term) ||
                sub.phone.toLowerCase().includes(term)
        );
    }, [submissions, searchTerm]);

    const handleExport = () => {
        if (!filteredSubmissions || filteredSubmissions.length === 0) return;
        exportToCSV(filteredSubmissions);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
            </div>
        );
    }

    return (
        <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="text-amber-400">Enrollment Submissions</CardTitle>
                        <CardDescription className="text-purple-200">
                            View and export all enrollment form submissions
                        </CardDescription>
                    </div>
                    <Button
                        onClick={handleExport}
                        disabled={!filteredSubmissions || filteredSubmissions.length === 0}
                        className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="mb-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                        <Input
                            placeholder="Search by name, email, or phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 bg-purple-950/50 border-purple-700 text-white"
                        />
                    </div>
                </div>

                {filteredSubmissions && filteredSubmissions.length > 0 ? (
                    <div className="rounded-lg border border-purple-700 overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-purple-950/50">
                                    <TableHead className="text-amber-300">Name</TableHead>
                                    <TableHead className="text-amber-300">Email</TableHead>
                                    <TableHead className="text-amber-300">Phone</TableHead>
                                    <TableHead className="text-amber-300">Submitted</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredSubmissions.map((submission, index) => (
                                    <TableRow key={index} className="border-purple-700">
                                        <TableCell className="text-purple-100">{submission.name}</TableCell>
                                        <TableCell className="text-purple-100">{submission.email}</TableCell>
                                        <TableCell className="text-purple-100">{submission.phone}</TableCell>
                                        <TableCell className="text-purple-100">
                                            {new Date(Number(submission.timestamp) / 1_000_000).toLocaleString()}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <p className="text-center text-purple-300 py-8">
                        {searchTerm ? 'No submissions match your search.' : 'No enrollments yet.'}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
