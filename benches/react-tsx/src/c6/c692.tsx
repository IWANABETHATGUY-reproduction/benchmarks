import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2077 } from '../c20/c2077';
import { Component2078 } from '../c20/c2078';
import { Component2079 } from '../c20/c2079';

interface Item692<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode692 { Compact, Expanded, Hidden }

export interface Component692Props extends BaseProps {
  label?: string;
  initialMode?: Mode692;
  children?: ReactNode;
}

function computeItems692(seed: number, size: number): Item692[] {
  const items: Item692[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 370) % 997 });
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

export function Component692({ id, depth, className, onSelect, label = 'Component 692', initialMode = Mode692.Compact }: Component692Props) {
  const [mode, setMode] = useState<Mode692>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems692(370, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode692.Compact ? Mode692.Expanded : Mode692.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode692.Hidden) return null;

  return (
    <section className={classNames('component-692', className, mode === Mode692.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode692.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2077 id={id + '-2077'} depth={depth + 1} onSelect={onSelect} />
        <Component2078 id={id + '-2078'} depth={depth + 1} onSelect={onSelect} />
        <Component2079 id={id + '-2079'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
