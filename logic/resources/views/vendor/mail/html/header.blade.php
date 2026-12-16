<tr>
<td class="header">
<a href="{{ $url }}" style="display: inline-block;">
@if (trim($slot) === 'Laravel')
<img src="https://rio.medvieexpert.com/drawables/mvlt.png" class="logo" alt="Laravel Logo">
@else 
<img src="https://rio.medvieexpert.com/drawables/mvlt.png" class="logo" alt="Logo"> 
{{ $slot }}
@endif 
</a>
</td>
</tr>
