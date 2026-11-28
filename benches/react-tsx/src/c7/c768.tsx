import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2305 } from '../c23/c2305';
import { Component2306 } from '../c23/c2306';
import { Component2307 } from '../c23/c2307';

interface Item768<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode768 { Compact, Expanded, Hidden }

export interface Component768Props extends BaseProps {
  label?: string;
  initialMode?: Mode768;
  children?: ReactNode;
}

function computeItems768(seed: number, size: number): Item768[] {
  const items: Item768[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 718) % 997 });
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

export function Component768({ id, depth, className, onSelect, label = 'Component 768', initialMode = Mode768.Compact }: Component768Props) {
  const [mode, setMode] = useState<Mode768>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems768(718, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode768.Compact ? Mode768.Expanded : Mode768.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode768.Hidden) return null;

  return (
    <section className={classNames('component-768', className, mode === Mode768.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode768.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2305 id={id + '-2305'} depth={depth + 1} onSelect={onSelect} />
        <Component2306 id={id + '-2306'} depth={depth + 1} onSelect={onSelect} />
        <Component2307 id={id + '-2307'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
