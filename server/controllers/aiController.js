import {improveSummary,grammarSuggestions} from "../services/aiService.js"; import {atsAnalyze} from "../services/atsService.js";
export function improve(req,res){res.json({text:improveSummary(req.body.text)});}
export function grammar(req,res){res.json({suggestions:grammarSuggestions(req.body.text)});}
export function ats(req,res){res.json(atsAnalyze(req.body.data,req.body.job));}
