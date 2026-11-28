import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component241 } from '../c2/c241';
import { Component242 } from '../c2/c242';
import { Component243 } from '../c2/c243';

interface Item80<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode80 { Compact, Expanded, Hidden }

export interface Component80Props extends BaseProps {
  label?: string;
  initialMode?: Mode80;
  children?: ReactNode;
}

function computeItems80(seed: number, size: number): Item80[] {
  const items: Item80[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 657) % 997 });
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

export function Component80({ id, depth, className, onSelect, label = 'Component 80', initialMode = Mode80.Compact }: Component80Props) {
  const [mode, setMode] = useState<Mode80>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems80(657, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode80.Compact ? Mode80.Expanded : Mode80.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode80.Hidden) return null;

  return (
    <section className={classNames('component-80', className, mode === Mode80.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode80.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component241 id={id + '-241'} depth={depth + 1} onSelect={onSelect} />
        <Component242 id={id + '-242'} depth={depth + 1} onSelect={onSelect} />
        <Component243 id={id + '-243'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
