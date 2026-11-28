import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1867 } from '../c18/c1867';
import { Component1868 } from '../c18/c1868';
import { Component1869 } from '../c18/c1869';

interface Item622<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode622 { Compact, Expanded, Hidden }

export interface Component622Props extends BaseProps {
  label?: string;
  initialMode?: Mode622;
  children?: ReactNode;
}

function computeItems622(seed: number, size: number): Item622[] {
  const items: Item622[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 203) % 997 });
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

export function Component622({ id, depth, className, onSelect, label = 'Component 622', initialMode = Mode622.Compact }: Component622Props) {
  const [mode, setMode] = useState<Mode622>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems622(203, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode622.Compact ? Mode622.Expanded : Mode622.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode622.Hidden) return null;

  return (
    <section className={classNames('component-622', className, mode === Mode622.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode622.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1867 id={id + '-1867'} depth={depth + 1} onSelect={onSelect} />
        <Component1868 id={id + '-1868'} depth={depth + 1} onSelect={onSelect} />
        <Component1869 id={id + '-1869'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
