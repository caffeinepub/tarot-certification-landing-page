import { useState } from 'react';
import { useLandingPageContent } from '../../hooks/useLandingPageContent';
import { useFaqMutations } from '../../hooks/useFaqMutations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from '../ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Loader2, Plus, Edit, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { toast } from 'sonner';
import type { FaqItem } from '../../backend';

export default function FaqManager() {
    const { data: content, isLoading } = useLandingPageContent();
    const { addFaq, updateFaq, deleteFaq, reorderFaqs } = useFaqMutations();

    const [newQuestion, setNewQuestion] = useState('');
    const [newAnswer, setNewAnswer] = useState('');
    const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const handleAdd = () => {
        if (!newQuestion || !newAnswer) {
            toast.error('Please fill in both question and answer');
            return;
        }

        const newFaq: FaqItem = {
            id: BigInt(0),
            question: newQuestion,
            answer: newAnswer,
            index: BigInt(content?.faqs.length || 0)
        };

        addFaq(newFaq, {
            onSuccess: () => {
                toast.success('FAQ added successfully!');
                setNewQuestion('');
                setNewAnswer('');
                setIsAddDialogOpen(false);
            },
            onError: (error) => {
                toast.error('Failed to add FAQ', { description: error.message });
            }
        });
    };

    const handleUpdate = () => {
        if (!editingFaq) return;

        updateFaq(editingFaq, {
            onSuccess: () => {
                toast.success('FAQ updated successfully!');
                setEditingFaq(null);
                setIsEditDialogOpen(false);
            },
            onError: (error) => {
                toast.error('Failed to update FAQ', { description: error.message });
            }
        });
    };

    const handleDelete = (id: bigint) => {
        deleteFaq(id, {
            onSuccess: () => {
                toast.success('FAQ deleted successfully!');
            },
            onError: (error) => {
                toast.error('Failed to delete FAQ', { description: error.message });
            }
        });
    };

    const handleMove = (index: number, direction: 'up' | 'down') => {
        if (!content?.faqs) return;

        const faqs = [...content.faqs];
        const newIndex = direction === 'up' ? index - 1 : index + 1;

        if (newIndex < 0 || newIndex >= faqs.length) return;

        [faqs[index], faqs[newIndex]] = [faqs[newIndex], faqs[index]];

        const ids = faqs.map((faq) => faq.id);
        reorderFaqs(ids, {
            onSuccess: () => {
                toast.success('FAQ order updated!');
            },
            onError: (error) => {
                toast.error('Failed to reorder FAQs', { description: error.message });
            }
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="text-amber-400">FAQ Management</CardTitle>
                            <CardDescription className="text-purple-200">Add, edit, delete, and reorder FAQ items</CardDescription>
                        </div>
                        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add FAQ
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-purple-900 border-purple-700">
                                <DialogHeader>
                                    <DialogTitle className="text-amber-400">Add New FAQ</DialogTitle>
                                    <DialogDescription className="text-purple-200">Create a new FAQ item</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="newQuestion" className="text-purple-100">
                                            Question
                                        </Label>
                                        <Input
                                            id="newQuestion"
                                            value={newQuestion}
                                            onChange={(e) => setNewQuestion(e.target.value)}
                                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                                            placeholder="Enter question..."
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="newAnswer" className="text-purple-100">
                                            Answer
                                        </Label>
                                        <Textarea
                                            id="newAnswer"
                                            value={newAnswer}
                                            onChange={(e) => setNewAnswer(e.target.value)}
                                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                                            placeholder="Enter answer..."
                                        />
                                    </div>
                                    <Button onClick={handleAdd} className="w-full bg-amber-500 hover:bg-amber-600 text-black">
                                        Add FAQ
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {content?.faqs && content.faqs.length > 0 ? (
                            content.faqs.map((faq, index) => (
                                <div
                                    key={Number(faq.id)}
                                    className="bg-purple-950/50 border border-purple-700 rounded-lg p-4 space-y-2"
                                >
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-amber-300 mb-1">{faq.question}</h4>
                                            <p className="text-purple-100 text-sm">{faq.answer}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleMove(index, 'up')}
                                                disabled={index === 0}
                                            >
                                                <ArrowUp className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleMove(index, 'down')}
                                                disabled={index === content.faqs.length - 1}
                                            >
                                                <ArrowDown className="w-4 h-4" />
                                            </Button>
                                            <Dialog open={isEditDialogOpen && editingFaq?.id === faq.id} onOpenChange={setIsEditDialogOpen}>
                                                <DialogTrigger asChild>
                                                    <Button size="sm" variant="outline" onClick={() => setEditingFaq(faq)}>
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="bg-purple-900 border-purple-700">
                                                    <DialogHeader>
                                                        <DialogTitle className="text-amber-400">Edit FAQ</DialogTitle>
                                                    </DialogHeader>
                                                    <div className="space-y-4">
                                                        <div>
                                                            <Label className="text-purple-100">Question</Label>
                                                            <Input
                                                                value={editingFaq?.question || ''}
                                                                onChange={(e) =>
                                                                    setEditingFaq(
                                                                        editingFaq ? { ...editingFaq, question: e.target.value } : null
                                                                    )
                                                                }
                                                                className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                                                            />
                                                        </div>
                                                        <div>
                                                            <Label className="text-purple-100">Answer</Label>
                                                            <Textarea
                                                                value={editingFaq?.answer || ''}
                                                                onChange={(e) =>
                                                                    setEditingFaq(
                                                                        editingFaq ? { ...editingFaq, answer: e.target.value } : null
                                                                    )
                                                                }
                                                                className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                                                            />
                                                        </div>
                                                        <Button
                                                            onClick={handleUpdate}
                                                            className="w-full bg-amber-500 hover:bg-amber-600 text-black"
                                                        >
                                                            Update FAQ
                                                        </Button>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button size="sm" variant="destructive">
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent className="bg-purple-900 border-purple-700">
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle className="text-amber-400">Delete FAQ</AlertDialogTitle>
                                                        <AlertDialogDescription className="text-purple-200">
                                                            Are you sure you want to delete this FAQ? This action cannot be undone.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => handleDelete(faq.id)}
                                                            className="bg-red-600 hover:bg-red-700"
                                                        >
                                                            Delete
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center text-purple-300 py-8">No FAQs yet. Add your first FAQ!</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
