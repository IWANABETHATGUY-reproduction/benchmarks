import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component706 } from '../c7/c706';
import { Component707 } from '../c7/c707';
import { Component708 } from '../c7/c708';

interface Item235<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode235 { Compact, Expanded, Hidden }

export interface Component235Props extends BaseProps {
  label?: string;
  initialMode?: Mode235;
  children?: ReactNode;
}

function computeItems235(seed: number, size: number): Item235[] {
  const items: Item235[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 564) % 997 });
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

export function Component235({ id, depth, className, onSelect, label = 'Component 235', initialMode = Mode235.Compact }: Component235Props) {
  const [mode, setMode] = useState<Mode235>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems235(564, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode235.Compact ? Mode235.Expanded : Mode235.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode235.Hidden) return null;

  return (
    <section className={classNames('component-235', className, mode === Mode235.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode235.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component706 id={id + '-706'} depth={depth + 1} onSelect={onSelect} />
        <Component707 id={id + '-707'} depth={depth + 1} onSelect={onSelect} />
        <Component708 id={id + '-708'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
