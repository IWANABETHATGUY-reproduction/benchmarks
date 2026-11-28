import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2470 } from '../c24/c2470';
import { Component2471 } from '../c24/c2471';
import { Component2472 } from '../c24/c2472';

interface Item823<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode823 { Compact, Expanded, Hidden }

export interface Component823Props extends BaseProps {
  label?: string;
  initialMode?: Mode823;
  children?: ReactNode;
}

function computeItems823(seed: number, size: number): Item823[] {
  const items: Item823[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component823({ id, depth, className, onSelect, label = 'Component 823', initialMode = Mode823.Compact }: Component823Props) {
  const [mode, setMode] = useState<Mode823>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems823(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode823.Compact ? Mode823.Expanded : Mode823.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode823.Hidden) return null;

  return (
    <section className={classNames('component-823', className, mode === Mode823.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode823.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2470 id={id + '-2470'} depth={depth + 1} onSelect={onSelect} />
        <Component2471 id={id + '-2471'} depth={depth + 1} onSelect={onSelect} />
        <Component2472 id={id + '-2472'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
