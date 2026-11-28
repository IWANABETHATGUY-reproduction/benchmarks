import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1021 } from '../c10/c1021';
import { Component1022 } from '../c10/c1022';
import { Component1023 } from '../c10/c1023';

interface Item340<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode340 { Compact, Expanded, Hidden }

export interface Component340Props extends BaseProps {
  label?: string;
  initialMode?: Mode340;
  children?: ReactNode;
}

function computeItems340(seed: number, size: number): Item340[] {
  const items: Item340[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 607) % 997 });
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

export function Component340({ id, depth, className, onSelect, label = 'Component 340', initialMode = Mode340.Compact }: Component340Props) {
  const [mode, setMode] = useState<Mode340>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems340(607, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode340.Compact ? Mode340.Expanded : Mode340.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode340.Hidden) return null;

  return (
    <section className={classNames('component-340', className, mode === Mode340.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode340.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1021 id={id + '-1021'} depth={depth + 1} onSelect={onSelect} />
        <Component1022 id={id + '-1022'} depth={depth + 1} onSelect={onSelect} />
        <Component1023 id={id + '-1023'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
