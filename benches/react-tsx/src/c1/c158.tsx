import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component475 } from '../c4/c475';
import { Component476 } from '../c4/c476';
import { Component477 } from '../c4/c477';

interface Item158<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode158 { Compact, Expanded, Hidden }

export interface Component158Props extends BaseProps {
  label?: string;
  initialMode?: Mode158;
  children?: ReactNode;
}

function computeItems158(seed: number, size: number): Item158[] {
  const items: Item158[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 762) % 997 });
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

export function Component158({ id, depth, className, onSelect, label = 'Component 158', initialMode = Mode158.Compact }: Component158Props) {
  const [mode, setMode] = useState<Mode158>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems158(762, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode158.Compact ? Mode158.Expanded : Mode158.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode158.Hidden) return null;

  return (
    <section className={classNames('component-158', className, mode === Mode158.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode158.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component475 id={id + '-475'} depth={depth + 1} onSelect={onSelect} />
        <Component476 id={id + '-476'} depth={depth + 1} onSelect={onSelect} />
        <Component477 id={id + '-477'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
