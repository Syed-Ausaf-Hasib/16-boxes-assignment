<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Box;
use Illuminate\Support\Facades\Mail;

class BoxController extends Controller
{
    // Store boxes in DB
    public function store(Request $request)
    {
        $boxes = $request->all();

        foreach ($boxes as $b) {
            Box::create([
                'height' => $b['height'] ?? 40,
                'width'  => $b['width'] ?? 100,
                'color'  => $b['color'],
            ]);
        }

        return response()->json(['success' => true]);
    }

    // Send email when 16 boxes reached
    public function sendEmail(Request $request)
    {
        Mail::raw('16 Boxes have been generated.', function ($message) {
            $message->to('Dawood.ahmed@collaborak.com')
                    ->subject('1st Task Done - Syed Ausaf Hasib');
        });

        return response()->json(['email' => 'sent']);
    }
}


