import MarketingLayout from "./(marketing)/layout";
import NotFound from "./(marketing)/not-found";

// Any unknown address (exported as 404.html, which GitHub Pages serves) gets the marketing 404 with its header and footer.
export default function RootNotFound() {
  return (
    <MarketingLayout>
      <NotFound />
    </MarketingLayout>
  );
}
