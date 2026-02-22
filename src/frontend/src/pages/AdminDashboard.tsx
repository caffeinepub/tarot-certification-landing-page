import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import ContentEditor from '../components/admin/ContentEditor';
import BatchDateTimeEditor from '../components/admin/BatchDateTimeEditor';
import FaqManager from '../components/admin/FaqManager';
import EnrollmentsTable from '../components/admin/EnrollmentsTable';
import SectionVisibilityToggle from '../components/admin/SectionVisibilityToggle';
import { Loader2, ArrowLeft, LogOut } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

function LoginPrompt() {
    const navigate = useNavigate();
    const { login } = useInternetIdentity();

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
            <Card className="max-w-md bg-purple-900/30 backdrop-blur-sm border-2 border-amber-400">
                <CardHeader>
                    <CardTitle className="text-2xl text-amber-400">Admin Login Required</CardTitle>
                    <CardDescription className="text-purple-200">
                        Please log in with Internet Identity to access the admin dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button onClick={login} className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold">
                        Login with Internet Identity
                    </Button>
                    <Button onClick={() => navigate({ to: '/' })} variant="outline" className="w-full">
                        Back to Landing Page
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const { identity, clear, isInitializing } = useInternetIdentity();
    const { data: isAdmin, isLoading: isCheckingAdmin } = useIsCallerAdmin();
    const queryClient = useQueryClient();

    const handleLogout = async () => {
        await clear();
        queryClient.clear();
        navigate({ to: '/' });
    };

    if (isInitializing || isCheckingAdmin) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
                <Loader2 className="w-12 h-12 animate-spin text-amber-400" />
            </div>
        );
    }

    if (!identity) {
        return <LoginPrompt />;
    }

    if (!isAdmin) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
                <Card className="max-w-md bg-red-900/30 backdrop-blur-sm border-2 border-red-500">
                    <CardHeader>
                        <CardTitle className="text-2xl text-red-400">Access Denied</CardTitle>
                        <CardDescription className="text-purple-200">
                            You do not have admin permissions to access this dashboard.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={() => navigate({ to: '/' })} className="w-full">
                            Back to Landing Page
                        </Button>
                        <Button onClick={handleLogout} variant="outline" className="w-full">
                            Logout
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black text-white">
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-amber-400 mb-2">Admin Dashboard</h1>
                        <p className="text-purple-200">Manage your landing page content</p>
                    </div>
                    <div className="flex gap-4">
                        <Button onClick={() => navigate({ to: '/' })} variant="outline">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            View Landing Page
                        </Button>
                        <Button onClick={handleLogout} variant="destructive">
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>

                <Tabs defaultValue="content" className="space-y-6">
                    <TabsList className="grid grid-cols-4 lg:grid-cols-5 gap-2 bg-purple-900/50 p-2">
                        <TabsTrigger value="content">Content</TabsTrigger>
                        <TabsTrigger value="batch">Batch Settings</TabsTrigger>
                        <TabsTrigger value="faq">FAQ</TabsTrigger>
                        <TabsTrigger value="enrollments">Enrollments</TabsTrigger>
                        <TabsTrigger value="visibility">Visibility</TabsTrigger>
                    </TabsList>

                    <TabsContent value="content">
                        <ContentEditor />
                    </TabsContent>

                    <TabsContent value="batch">
                        <BatchDateTimeEditor />
                    </TabsContent>

                    <TabsContent value="faq">
                        <FaqManager />
                    </TabsContent>

                    <TabsContent value="enrollments">
                        <EnrollmentsTable />
                    </TabsContent>

                    <TabsContent value="visibility">
                        <SectionVisibilityToggle />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
