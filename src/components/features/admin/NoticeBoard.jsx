import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useData } from '@/context/DataContext';

const NoticeBoard = () => {
    const { notices, addNotice } = useData();
    const [formData, setFormData] = useState({ title: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.message) return;

        addNotice(formData);
        setFormData({ title: '', message: '' });
    };

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Post New Notice</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Important Announcement"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <textarea
                                id="message"
                                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Details about the announcement..."
                            />
                        </div>
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Post Notice</Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Notices</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 max-h-[300px] overflow-y-auto">
                        {notices.length === 0 ? (
                            <p className="text-muted-foreground text-sm">No notices posted.</p>
                        ) : (
                            notices.map(notice => (
                                <div key={notice.id} className="border p-3 rounded bg-gray-50">
                                    <h4 className="font-bold">{notice.title}</h4>
                                    <p className="text-sm text-gray-600 mt-1">{notice.message}</p>
                                    <p className="text-xs text-gray-400 mt-2">{new Date(notice.date).toLocaleDateString()}</p>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default NoticeBoard;
