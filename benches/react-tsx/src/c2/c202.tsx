import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component607 } from '../c6/c607';
import { Component608 } from '../c6/c608';
import { Component609 } from '../c6/c609';

interface Item202<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode202 { Compact, Expanded, Hidden }

export interface Component202Props extends BaseProps {
  label?: string;
  initialMode?: Mode202;
  children?: ReactNode;
}

function computeItems202(seed: number, size: number): Item202[] {
  const items: Item202[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 391) % 997 });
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

export function Component202({ id, depth, className, onSelect, label = 'Component 202', initialMode = Mode202.Compact }: Component202Props) {
  const [mode, setMode] = useState<Mode202>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems202(391, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode202.Compact ? Mode202.Expanded : Mode202.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode202.Hidden) return null;

  return (
    <section className={classNames('component-202', className, mode === Mode202.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode202.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component607 id={id + '-607'} depth={depth + 1} onSelect={onSelect} />
        <Component608 id={id + '-608'} depth={depth + 1} onSelect={onSelect} />
        <Component609 id={id + '-609'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
