import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1051 } from '../c10/c1051';
import { Component1052 } from '../c10/c1052';
import { Component1053 } from '../c10/c1053';

interface Item350<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode350 { Compact, Expanded, Hidden }

export interface Component350Props extends BaseProps {
  label?: string;
  initialMode?: Mode350;
  children?: ReactNode;
}

function computeItems350(seed: number, size: number): Item350[] {
  const items: Item350[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 243) % 997 });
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

export function Component350({ id, depth, className, onSelect, label = 'Component 350', initialMode = Mode350.Compact }: Component350Props) {
  const [mode, setMode] = useState<Mode350>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems350(243, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode350.Compact ? Mode350.Expanded : Mode350.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode350.Hidden) return null;

  return (
    <section className={classNames('component-350', className, mode === Mode350.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode350.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1051 id={id + '-1051'} depth={depth + 1} onSelect={onSelect} />
        <Component1052 id={id + '-1052'} depth={depth + 1} onSelect={onSelect} />
        <Component1053 id={id + '-1053'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
