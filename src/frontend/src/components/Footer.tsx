import { Heart } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const appIdentifier = encodeURIComponent(window.location.hostname || 'tarot-certification');

    return (
        <footer className="bg-black border-t border-purple-800 py-8">
            <div className="container mx-auto px-4 text-center">
                <p className="text-purple-300 flex items-center justify-center gap-2">
                    Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using{' '}
                    <a
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-400 hover:text-amber-300 underline"
                    >
                        caffeine.ai
                    </a>
                </p>
                <p className="text-purple-400 text-sm mt-2">© {currentYear} Sanjana Krishnan. All rights reserved.</p>
            </div>
        </footer>
    );
}
