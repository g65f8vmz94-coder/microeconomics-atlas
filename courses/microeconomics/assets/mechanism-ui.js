import {startPublicProjectStory} from './public-project-ui.js?v=47a682e4a15b';
import {startTruthfulReportStory} from './truthful-report-ui.js?v=b6256365a719';
import {startVCGStory} from './vcg-story-ui.js?v=ca3f2e9f44e5';

const requested=new URLSearchParams(location.search).get('case');
const lesson=window.LESSON?.id;
if(lesson==='17.1')startPublicProjectStory(requested);
else if(lesson==='17.2')startTruthfulReportStory(requested);
else if(lesson==='17.3')startVCGStory(requested);
