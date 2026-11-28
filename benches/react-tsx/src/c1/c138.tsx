import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component415 } from '../c4/c415';
import { Component416 } from '../c4/c416';
import { Component417 } from '../c4/c417';

interface Item138<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode138 { Compact, Expanded, Hidden }

export interface Component138Props extends BaseProps {
  label?: string;
  initialMode?: Mode138;
  children?: ReactNode;
}

function computeItems138(seed: number, size: number): Item138[] {
  const items: Item138[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 264) % 997 });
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

export function Component138({ id, depth, className, onSelect, label = 'Component 138', initialMode = Mode138.Compact }: Component138Props) {
  const [mode, setMode] = useState<Mode138>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems138(264, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode138.Compact ? Mode138.Expanded : Mode138.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode138.Hidden) return null;

  return (
    <section className={classNames('component-138', className, mode === Mode138.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode138.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component415 id={id + '-415'} depth={depth + 1} onSelect={onSelect} />
        <Component416 id={id + '-416'} depth={depth + 1} onSelect={onSelect} />
        <Component417 id={id + '-417'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
