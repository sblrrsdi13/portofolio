import PortfolioDetail, {
  detailMetadata,
  type DetailPageProps,
} from '@/components/PortfolioDetail';
export { generateStaticParams } from '@/components/PortfolioDetail';
export function generateMetadata(props: DetailPageProps) {
  return detailMetadata(props, false);
}
export default function Page(props: DetailPageProps) {
  return <PortfolioDetail {...props} id={false} />;
}
