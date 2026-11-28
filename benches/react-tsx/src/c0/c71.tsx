import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component214 } from '../c2/c214';
import { Component215 } from '../c2/c215';
import { Component216 } from '../c2/c216';

interface Item71<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode71 { Compact, Expanded, Hidden }

export interface Component71Props extends BaseProps {
  label?: string;
  initialMode?: Mode71;
  children?: ReactNode;
}

function computeItems71(seed: number, size: number): Item71[] {
  const items: Item71[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 676) % 997 });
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

export function Component71({ id, depth, className, onSelect, label = 'Component 71', initialMode = Mode71.Compact }: Component71Props) {
  const [mode, setMode] = useState<Mode71>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems71(676, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode71.Compact ? Mode71.Expanded : Mode71.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode71.Hidden) return null;

  return (
    <section className={classNames('component-71', className, mode === Mode71.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode71.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component214 id={id + '-214'} depth={depth + 1} onSelect={onSelect} />
        <Component215 id={id + '-215'} depth={depth + 1} onSelect={onSelect} />
        <Component216 id={id + '-216'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
