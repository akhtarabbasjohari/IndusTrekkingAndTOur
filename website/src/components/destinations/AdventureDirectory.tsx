
import type {Adventure} from '@/content/indus-adventures';
import DestinationCatalog from './DestinationCatalog';

export default function AdventureDirectory({all}:{all:Adventure[]}){
 return <DestinationCatalog all={all}/>;
}
