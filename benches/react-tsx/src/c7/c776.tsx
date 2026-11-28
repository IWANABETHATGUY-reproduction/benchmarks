import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2329 } from '../c23/c2329';
import { Component2330 } from '../c23/c2330';
import { Component2331 } from '../c23/c2331';

interface Item776<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode776 { Compact, Expanded, Hidden }

export interface Component776Props extends BaseProps {
  label?: string;
  initialMode?: Mode776;
  children?: ReactNode;
}

function computeItems776(seed: number, size: number): Item776[] {
  const items: Item776[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 463) % 997 });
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

export function Component776({ id, depth, className, onSelect, label = 'Component 776', initialMode = Mode776.Compact }: Component776Props) {
  const [mode, setMode] = useState<Mode776>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems776(463, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode776.Compact ? Mode776.Expanded : Mode776.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode776.Hidden) return null;

  return (
    <section className={classNames('component-776', className, mode === Mode776.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode776.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2329 id={id + '-2329'} depth={depth + 1} onSelect={onSelect} />
        <Component2330 id={id + '-2330'} depth={depth + 1} onSelect={onSelect} />
        <Component2331 id={id + '-2331'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
