import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component520 } from '../c5/c520';
import { Component521 } from '../c5/c521';
import { Component522 } from '../c5/c522';

interface Item173<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode173 { Compact, Expanded, Hidden }

export interface Component173Props extends BaseProps {
  label?: string;
  initialMode?: Mode173;
  children?: ReactNode;
}

function computeItems173(seed: number, size: number): Item173[] {
  const items: Item173[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 923) % 997 });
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

export function Component173({ id, depth, className, onSelect, label = 'Component 173', initialMode = Mode173.Compact }: Component173Props) {
  const [mode, setMode] = useState<Mode173>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems173(923, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode173.Compact ? Mode173.Expanded : Mode173.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode173.Hidden) return null;

  return (
    <section className={classNames('component-173', className, mode === Mode173.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode173.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component520 id={id + '-520'} depth={depth + 1} onSelect={onSelect} />
        <Component521 id={id + '-521'} depth={depth + 1} onSelect={onSelect} />
        <Component522 id={id + '-522'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
